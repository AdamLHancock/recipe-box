# Recipe Box v1 — Architecture

This diagram shows the parts of the system and the flow of data between them. See [design.md](design.md) for the full design.

```mermaid
flowchart LR
    subgraph Author["Owner"]
        VS["VS Code<br/>npm run new -- &lt;slug&gt;"]
        WEB["GitHub web editor<br/>README template"]
    end

    subgraph Repo["GitHub repository (public)"]
        RECIPES["recipes/*.md<br/>front matter + steps"]
        SRC["Eleventy templates<br/>search script, CSS"]
        CHECK["Recipe check<br/>title + ingredients"]
    end

    subgraph Actions["GitHub Actions (push to main)"]
        BUILD["Eleventy 3 build<br/>Node.js LTS"]
    end

    subgraph Pages["GitHub Pages<br/>username.github.io/recipe-box"]
        HOME["/ home<br/>search box + A–Z list"]
        RECIPE["/recipes/&lt;slug&gt;/"]
        TAGS["/tags/ and /tags/&lt;tag&gt;/"]
        INDEX["search.json"]
    end

    PHONE["Visitor browser<br/>phone first, Pico.css"]

    VS -->|commit and push| RECIPES
    WEB -->|commit| RECIPES
    RECIPES --> BUILD
    SRC --> BUILD
    CHECK -->|stops build on error| BUILD
    BUILD -->|deploy if build passes| Pages
    PHONE -->|reads| HOME
    PHONE -->|reads| RECIPE
    PHONE -->|reads| TAGS
    HOME -->|fetch, filter in browser| INDEX
```

| Part | Job |
| --- | --- |
| `recipes/*.md` | One file for each recipe. The only data source. |
| Eleventy templates | Make the recipe, home and tag pages. Write `search.json`. |
| Recipe check | Stops the build if a recipe has no title or no ingredients. |
| GitHub Actions | Builds the site on each push to `main`. Deploys it to Pages. |
| GitHub Pages | Serves static files. There is no server code. |
| Search script | Loads `search.json`. Filters the home page list by title and ingredient. |
