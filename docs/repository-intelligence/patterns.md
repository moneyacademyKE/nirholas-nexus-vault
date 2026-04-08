# Lyra Intel - Architectural Patterns

## The "Codebase as a Value" Pattern

Instead of treating code as a "thing in a directory" or a "database entry," we treat it as an **Immutable Value** (`CodebaseSnapshot`) that is transformed by a series of functions.

- **Pattern**: `f(Context, CodebaseSnapshot) -> CodebaseSnapshot`
- **Application**: AST analysis, Dependency mapping, Pattern detection. Each stage returns a *new* snapshot of the codebase with additional metadata.

## The "Stateless Engine" Pattern

Orchestration should not be stateful. All "State" (config, plugins, results) is passed in as a context value.

- **Pattern**: `Engine.run(SystemContext, Input) -> Output`
- **Benefit**: Simplifies testing, enables parallel execution of multiple engines, and avoids initialization order bugs.

## The "Data-Driven Workflow" Pattern

Define the "Steps" of a task as data (lists of dicts/dataclasses), not as hardcoded method calls.

- **Pattern**: `Workflow([Step(handler="...", deps=[...])]).execute(Context)`
- **Benefit**: Decouples the *what* from the *how*, allowing for dynamic configuration of analysis tasks without architectural changes.

## The "Data-Driven Config" Pattern

Instead of environment variables or global flags, configuration is a **Data Value** passed to the system at startup.

- **Pattern**: `Server(ConfigValue(host="127.0.0.1", port=3004))`
- **Benefit**: Decouples the server's readiness for any network environment from its internal orchestration.

## The "Harden via Result Wrappers" Pattern

External tools and side-effect calls (like `git clone` or `pip install`) are wrapped in `Result` values that contain both the data and any potential errors.

- **Pattern**: `Result(success=True, data=..., errors=[])`
- **Benefit**: Prevents error propagation and ensures that the system can gracefully handle partial failures in massive codebases.
