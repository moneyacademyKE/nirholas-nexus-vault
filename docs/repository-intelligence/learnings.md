# Lyra Intel - Refactoring Learnings

## System Architecture

### 1. Functional vs. Stateful Orchestration
- **Learning**: De-complecting system orchestration from initialization and plugin registration significantly reduces complexity. By passing a `SystemContext` (immutable value) to pure functions, entire analysis pipelines become deterministic and easy to test.
- **Action**: Always prefer `ctx -> input -> output` over `self -> input -> side_effect`.

### 2. The Power of Data-Driven Workflows
- **Learning**: Moving logic from "code structures" to "data structures" (like `WorkflowDefinition`) allows for much more flexible and reusable components. The same workflow can now be executed by the CLI, the API, or a background worker without code duplication.
- **Action**: Treat "Control Flow" as "Data" when it involves multiple stages or dependencies.

### 3. Subprocess Coupling is a Risk
- **Learning**: Relying on string extraction from `subprocess.run` stdout is a common source of bugs in large-scale code analysis systems. Direct object-to-object communication (structured data) within the same process or via well-defined API values is far more robust.
- **Action**: Wrap external tools in narrow "Value-to-Value" adapters.

### 4. Immuntability in Python
- **Action**: Default to `frozen=True` for all result and config structures.

### 5. Configuration as Pure Data
- **Learning**: Configuration (like `host` and `port`) should not be "baked" into the logic of the server but should be passed as a simple data value. This makes the system "easier" to change (in the Hickey sense) without altering the "simplicity" of its core logic.
- **Action**: Always pass environment-specific parameters as initial data values at the entry point.
