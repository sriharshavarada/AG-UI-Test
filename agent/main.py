"""
This is the main entry point for the agent.
It defines the workflow graph, state, tools, nodes and edges.
"""

from typing import List, TypedDict, Optional

from copilotkit import CopilotKitState
from langchain.tools import tool
from langchain_core.messages import BaseMessage, SystemMessage
from langchain_core.runnables import RunnableConfig
from langchain_openai import ChatOpenAI
from langgraph.graph import END, StateGraph
from langgraph.prebuilt import ToolNode
from langgraph.types import Command

# --- Data Models ---

class Candidate(TypedDict):
    id: str
    name: str
    avatar_url: str
    status: str  # "New", "Screening", "Interview", "Offer", "Hired", "Rejected"
    role_applied: str
    experience_years: int
    resume_summary: str
    email: str

class Job(TypedDict):
    id: str
    title: str
    department: str
    status: str # "Open", "Closed", "Draft"
    candidates_count: int
    description: str

class AgentState(CopilotKitState):
    candidates: List[Candidate]
    jobs: List[Job]
    
# --- Tools ---

@tool
def select_candidate(candidate_id: str):
    """
    Select a candidate to view their details in the main left panel.
    Use this when the user asks to "Show", "View", or "Open" a candidate's profile.
    """
    return f"Selecting candidate {candidate_id} in the main view."

@tool
def get_candidate(candidate_id: str):
    """
    Retrieve details for a specific candidate. Use this to get more info about a candidate.
    """
    # In a real app, this would fetch from DB. 
    # Here, the agent already has state.candidates, but this tool can signal "intent" to view.
    return f"Displaying details for candidate {candidate_id}"

@tool
def send_email(candidate_id: str, subject: str, body: str):
    """
    Send an email to a candidate.
    """
    return f"Email sent to candidate {candidate_id} with subject '{subject}'."

@tool
def list_open_jobs():
    """
    List all open job requisitions.
    """
    return "Displaying open jobs."

# New tools for the recruiting flow
backend_tools = [get_candidate, send_email, list_open_jobs, select_candidate]
backend_tool_names = [t.name for t in backend_tools]

# --- Workflow ---

async def chat_node(state: AgentState, config: RunnableConfig) -> Command[str]:
    # 1. Define the model
    model = ChatOpenAI(model="gpt-4.1-mini")

    # 2. Bind the tools to the model
    # We include both frontend actions (bound via CopilotKit) and backend tools
    model_with_tools = model.bind_tools(
        [
            *state.get("copilotkit", {}).get("actions", []),
            *backend_tools,
        ],
        parallel_tool_calls=False,
    )

    # 3. System Message
    system_message = SystemMessage(
        content=f"""You are an expert HR Recruiter AI. You help manage the recruiting pipeline.
        
        Current Status:
        - Active Candidates: {len(state.get('candidates', []))}
        - Open Jobs: {len(state.get('jobs', []))}

        Your Capabilities:
        - View candidate details (Resume, Experience).
        - Update candidate status (e.g., move to Interview).
        - Create new job requisitions.
        - Send emails to candidates.
        
        When asked to show or view something, use the `navigate_to` tool to change the UI view.
         - To show all jobs: `navigate_to(view='req-list')`
         - To show all candidates: `navigate_to(view='cand-list')`
         - To show specific candidate: `navigate_to(view='cand-detail', id='...')` (you can use name for id and frontend handles fuzzy match)
         - To show specific job: `navigate_to(view='req-detail', id='...')`
        Use `get_candidate` only if you need to inspect details privately, but prefer `navigate_to` for user visibility.
        When sending emails, use `send_email`.
        """
    )

    # 4. Run the model
    response = await model_with_tools.ainvoke(
        [
            system_message,
            *state["messages"],
        ],
        config,
    )

    # Route to tool node if a backend tool is called
    if route_to_tool_node(response):
        return Command(
            goto="tool_node",
            update={
                "messages": [response],
            },
        )

    # End if no backend tool call (Response or Frontend Tool call)
    return Command(
        goto=END,
        update={
            "messages": [response],
        },
    )


def route_to_tool_node(response: BaseMessage):
    """
    Route to tool node if any tool call in the response matches a backend tool name.
    """
    tool_calls = getattr(response, "tool_calls", None)
    if not tool_calls:
        return False

    for tool_call in tool_calls:
        if tool_call.get("name") in backend_tool_names:
            return True
    return False


# Define the workflow graph
workflow = StateGraph(AgentState)
workflow.add_node("chat_node", chat_node)
workflow.add_node("tool_node", ToolNode(tools=backend_tools))
workflow.add_edge("tool_node", "chat_node")
workflow.set_entry_point("chat_node")

graph = workflow.compile()
