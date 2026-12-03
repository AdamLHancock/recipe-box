# Recipe Box

A static recipe site. Eleventy builds it and GitHub Pages serves it.

- Read [docs/design.md](docs/design.md) before you change the recipe format, the pages, search or the build.
- Read [docs/architecture.md](docs/architecture.md) before you add a part or move a responsibility between parts.

## Code: one responsibility, encapsulated

Give each module one responsibility. State it in one sentence without "and". If you cannot, split the module.

Encapsulate each module. Export the smallest interface that its callers use. Keep data shapes and helpers private.

Keep each rule of the recipe format in one module, which is its single source of truth. For example, the recipe check owns the required fields. The search filter owns the match logic. Other code calls these modules and does not copy their logic.

Apply these rules to the code that you write or change. If old code breaks them, tell the user and continue with the task.

## Writing: ASD-STE100

Write all docs, comments and responses to the user in ASD-STE100 Simplified Technical English:

- Write procedural sentences with a maximum of 20 words. Write descriptive sentences with a maximum of 25 words.
- Write one instruction in each sentence. Use the imperative: "Run the build."
- Use the active voice.
- Use the present, simple past and simple future tenses only.
- Use one word for one meaning. Use the same term each time.
- Write a maximum of 6 sentences in each paragraph. Give each paragraph one topic.
- Use a numbered list for steps in sequence.
- Start a safety or data-loss statement with WARNING, CAUTION or NOTE.

Keep code names, file paths, commands and quoted errors exactly as they are.
