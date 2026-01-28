# Agent Development Guide - Quick Reference

This document provides a quick reference for adding new agent tools and UI components to the AG-UI project.

---

## 🎯 The Pattern: 3-Phase Development

Every new agent feature follows this pattern:

### Phase 1: Backend (Python Agent)
### Phase 2: Frontend (React/TypeScript UI)
### Phase 3: Integration (CopilotKit Glue)

---

## 📝 Quick Checklist

When adding a new feature, follow these steps:

### Backend Changes (`agent/main.py`)
- [ ] 1. Add data model (TypedDict)
- [ ] 2. Update AgentState to include new data
- [ ] 3. Create @tool function
- [ ] 4. Register tool in backend_tools list
- [ ] 5. Update system prompt to mention new capability

### Frontend Changes (TypeScript/React)
- [ ] 6. Add TypeScript interface in `src/lib/types.ts`
- [ ] 7. Update AgentState interface
- [ ] 8. Add mock data in `src/lib/mock-data.ts`
- [ ] 9. Create component file (e.g., `XyzCard.tsx`)
- [ ] 10. Create view file if needed (e.g., `views/XyzList.tsx`)

### Integration Changes (`src/app/page.tsx`)
- [ ] 11. Add useFrontendTool for state updates
- [ ] 12. Add useRenderToolCall for chat UI (optional)
- [ ] 13. Update Dashboard routing if adding new view
- [ ] 14. Update INITIAL_STATE with mock data

---

## 🔧 Code Templates

### 1. Backend Tool Template

```python
# In agent/main.py

# Step 1: Define Data Model
class YourDataType(TypedDict):
    id: str
    name: str
    # ... other fields

# Step 2: Update AgentState
class AgentState(CopilotKitState):
    candidates: List[Candidate]
    jobs: List[Job]
    your_data: List[YourDataType]  # ADD THIS

# Step 3: Create Tool
@tool
def your_tool_name(param1: str, param2: str):
    """
    Description of what this tool does.
    
    Args:
        param1: Description
        param2: Description
    """
    return f"Action completed for {param1}"

# Step 4: Register Tool
backend_tools = [get_candidate, send_email, list_open_jobs, select_candidate, your_tool_name]

# Step 5: Update System Prompt (in chat_node function)
system_message = SystemMessage(
    content=f"""You are an expert HR Recruiter AI...
    
    Your Capabilities:
    - Your new capability here
    ...
    """
)
```

### 2. Frontend Component Template

```typescript
// src/components/recruiting/YourComponent.tsx

import { YourDataType } from "@/lib/types";
import { Icon1, Icon2 } from "lucide-react";

interface YourComponentProps {
  data: YourDataType;
}

export function YourComponent({ data }: YourComponentProps) {
  return (
    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-4 hover:bg-white/10 transition-all">
      <h3 className="text-white font-semibold">{data.name}</h3>
      {/* Your component content */}
    </div>
  );
}
```

### 3. Frontend Action Template

```typescript
// In src/app/page.tsx

useFrontendTool({
  name: "your_action_name",
  description: "What this action does",
  parameters: [
    { name: "param1", type: "string", required: true },
    { name: "param2", type: "string", required: false },
  ],
  handler: ({ param1, param2 }) => {
    // Your logic here
    const newItem = {
      id: `prefix${Date.now()}`,
      name: param1,
      // ... other fields
    };
    
    setState({ ...state, your_data: [...state.your_data, newItem] });
    return `Action completed: ${param1}`;
  },
});
```

### 4. Generative UI Template

```typescript
// In src/app/page.tsx

useRenderToolCall({
  name: "your_tool_name",
  description: "Visual confirmation for your action",
  parameters: [
    { name: "param1", type: "string", required: true },
  ],
  render: ({ args }) => {
    return (
      <div className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-lg flex items-start gap-3">
        <Icon className="w-5 h-5 text-blue-400 mt-0.5" />
        <div>
          <h3 className="text-blue-900 font-semibold mb-1">Action Completed</h3>
          <p className="text-blue-800 text-sm">{args.param1}</p>
        </div>
      </div>
    );
  },
});
```

---

## 📂 File Structure Reference

```
AG-UI_Project_Demo/
├── agent/
│   └── main.py                    # Backend agent logic
├── src/
│   ├── app/
│   │   └── page.tsx              # Main integration point
│   ├── components/
│   │   └── recruiting/
│   │       ├── YourComponent.tsx # Individual components
│   │       └── views/
│   │           └── YourView.tsx  # Full page views
│   └── lib/
│       ├── types.ts              # TypeScript interfaces
│       ├── mock-data.ts          # Sample data
│       └── mock-db.ts            # Initial state
```

---

## 🎓 Key Concepts

### Backend Tools vs Frontend Actions

| Backend Tools (`@tool`) | Frontend Actions (`useFrontendTool`) |
|------------------------|-------------------------------------|
| Python functions | TypeScript functions |
| Run on agent server | Run in browser |
| Use for: API calls, DB queries | Use for: UI updates, state changes |
| Example: `send_email` | Example: `navigate_to` |

### When to Use Each

- **Backend Tool**: When you need to perform server-side operations (send email, query database, call external API)
- **Frontend Action**: When you need to update UI state immediately (navigate, update status, create UI elements)
- **Both**: Often you'll create both - backend tool does the work, frontend action updates the UI

### Shared State Flow

```
User Message → Agent → Calls Tool → Updates State → UI Re-renders
                ↓
         Calls Frontend Action → Updates State → UI Re-renders
```

---

## 🧪 Testing Your Feature

### 1. Start the Development Servers

```bash
# Terminal 1: Start the agent (Python)
cd agent
source .venv/bin/activate
langgraph dev

# Terminal 2: Start the UI (Next.js)
npm run dev
```

### 2. Test in Browser

1. Open http://localhost:3000
2. Open the chat sidebar
3. Try commands like:
   - "Show me [your feature]"
   - "Create a new [your item]"
   - "Update [your item]"

### 3. Check the Console

- **Browser Console**: Shows frontend errors and state updates
- **Terminal (langgraph)**: Shows agent tool calls and responses

---

## 💡 Common Patterns

### Pattern 1: List View with Cards

```typescript
// View component
export function YourListView({ state }: { state: AgentState }) {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-white mb-4">Your Items</h1>
      <div className="grid gap-4">
        {state.your_data.map(item => (
          <YourCard key={item.id} data={item} />
        ))}
      </div>
    </div>
  );
}
```

### Pattern 2: Detail View

```typescript
// Detail view with ID routing
export function YourDetailView({ id, state }: { id: string; state: AgentState }) {
  const item = state.your_data.find(d => d.id === id);
  
  if (!item) return <div>Not found</div>;
  
  return (
    <div className="p-6">
      {/* Detail content */}
    </div>
  );
}
```

### Pattern 3: Status Updates

```typescript
useFrontendTool({
  name: "update_status",
  parameters: [
    { name: "id", type: "string", required: true },
    { name: "status", type: "string", required: true },
  ],
  handler: ({ id, status }) => {
    const newData = state.your_data.map(item =>
      item.id === id ? { ...item, status } : item
    );
    setState({ ...state, your_data: newData });
    return `Status updated to ${status}`;
  },
});
```

---

## 🚨 Common Mistakes to Avoid

1. **❌ Forgetting to register the tool**
   - Always add your tool to `backend_tools` list

2. **❌ Type mismatches**
   - Python `TypedDict` should match TypeScript `interface`

3. **❌ Not updating INITIAL_STATE**
   - New data types need initial mock data

4. **❌ Missing imports**
   - Import icons from `lucide-react`
   - Import types from `@/lib/types`

5. **❌ Not handling edge cases**
   - Check if items exist before accessing
   - Provide fallback UI for empty states

---

## 📚 Additional Resources

- **Detailed Tutorial**: See `hands-on-guide.md` in the artifacts folder
- **CopilotKit Docs**: https://docs.copilotkit.ai
- **LangGraph Docs**: https://langchain-ai.github.io/langgraph/
- **Lucide Icons**: https://lucide.dev

---

## 🎯 Your First Feature: Schedule Interview

For a complete, step-by-step walkthrough of building a real feature, see:
- **Detailed Guide**: `/Users/sriharshavinfinite.com/.gemini/antigravity/brain/41ecc768-228e-4afe-ae2f-ea3c4aed2efd/hands-on-guide.md`

This guide walks you through creating a complete "Schedule Interview" feature with all code snippets and explanations.

---

## 🔄 Development Workflow

```
1. Plan your feature
   ↓
2. Add backend tool (Python)
   ↓
3. Test tool in agent terminal
   ↓
4. Add TypeScript types
   ↓
5. Create React components
   ↓
6. Add frontend action
   ↓
7. Test in browser
   ↓
8. Add generative UI (optional)
   ↓
9. Refine and polish
```

---

**Happy Coding! 🚀**

Remember: Start small, test often, and build incrementally. Each feature you build will make the next one easier!
