# Tsukurikata · 作り方の作り方

[日本語](README.ja.md) · [Install](#install) · [How it works](skills/tsukurikata/SKILL.md) · [Contribute](CONTRIBUTING.md)

[Save the map](https://github.com/nomuman/tsukurikata/raw/refs/heads/main/examples/walk.html), open it offline, select **English**, then **Take a walk**. If you could pause just once, where would you stop? Choose first. Then see where the dog spent its week.

Back on the map, try **Only stops that happened once**. The most familiar spot disappears. Pick it again to return to your previous filter.

> My dog stops at the same utility pole every morning.
>
> **I see the same pole. My dog might be reading a new edition of the paper.**

Tsukurikata is an [Agent Skill](https://agentskills.io/) for turning one observation into five ideas, a small experiment, and a creative method you can use again.

## One walk, five ideas

1. [**A town without roads.**](#a-town-without-roads) Put a dot wherever your dog stops. Erase the route. What does your dog's town look like?
2. **The morning edition.** Write three imaginary headlines based on how carefully your dog inspects the pole.
3. **Borrowed time.** Find one thing you've never seen on this street. You have until the dog starts walking again.
4. **A score for two feet and four paws.** Keep the footsteps at a steady beat. Let the dog decide how long every rest lasts.
5. **The pole goes for a walk.** In a short story, the pole finally turns the corner to see where its favorite visitor lives.

## A town without roads

![Seven walks on the same map. Red dots cluster around a utility pole just before the park.](examples/walk.png)

Choose **Back to map**. Slide **Stops per place** to seven, then choose **Both**. The URL keeps the language, layer and filter. Your choice stays out of the URL. The town is fictional. No location access is needed.

<details>
<summary><strong>Try it with two sheets of paper</strong></summary>

Draw your three landmarks on the first sheet. On the second, mark only the places your dog stops. Hold them up to a window and you can see the town from both ends of the leash.

The method is **collect only the pauses**. For a reading journal, keep just the sentences where your hand stopped turning pages.

</details>

<details>
<summary><strong>Follow idea 3 through a correction</strong></summary>

> Go further with #3. I want to try it empty-handed.

Each time the dog stops, look for one detail you have never seen. Tomorrow, look for it again. If it has disappeared, that counts as tomorrow’s discovery.

> Wait, I stop first. The dog waits for me.

Remember one thing that caught your eye when you stopped. On the walk back, see how far away you can spot it without breaking stride.

</details>

## Install

With the [Skills CLI](https://github.com/vercel-labs/skills), run this in your project and select your agent.

```sh
npx skills add nomuman/tsukurikata --skill tsukurikata
```

For a manual install, copy the entire [skills/tsukurikata](skills/tsukurikata) directory, including its references, to your agent's skills directory. Keep the folder name `tsukurikata`.

## Try it

**Codex**

```text
$tsukurikata I waved goodbye to a friend on a train. I kept waving after her carriage passed. Questions only.
```

**Claude Code**

```text
/tsukurikata I always turn down the radio when I'm looking for a house number.
```

Use your own language. The core instructions and reference notes are written in Japanese. The skill asks the agent to respond in the language you use.

| Say | What happens |
| --- | --- |
| “Questions only.” | Get one question at a time, with room to find your own idea. |
| “Go further with #3.” | See what happens next without restarting the list. |
| “Take something away.” | Strip the idea down to the smallest experience worth keeping. |
| “Try that method on cooking.” | Carry the same creative move into another field. |
| “Save just the method.” | Get a Markdown entry or use a private destination you specify. |

## What gets saved?

“I like this” is feedback. Only an explicit request to save can add a note to the private notebook you specify. Without a private destination, you get Markdown in the conversation. Your agent handles file access and conversation history. Keep personal notebooks out of public repositories.

<details>
<summary>Notebook entry for idea 1</summary>

```md
### Keep only the pauses

From a walk with a dog.

1. Choose a continuous action.
2. Mark the places it stops.
3. Remove the connecting line and compare the remaining marks.

Try it at rehearsal. Mark each place where two musicians wait for each other.
```

</details>

[Ten sample responses](evals/responses.md) show how the answer changes when you ask for one question, three ideas or a closer look at the third idea.

## Explore

- [15 ways to change the question](skills/tsukurikata/references/lenses.md)
- [Worked examples in Japanese](skills/tsukurikata/references/examples.md)
- [Notebook rules](skills/tsukurikata/references/notebook.md)
- [Behavior checks](evals/cases.md)

## License

[MIT](LICENSE) © 2026 nomuman
