# Tsukurikata · 作り方の作り方

[日本語](README.ja.md) · [Install](#install) · [How it works](skills/tsukurikata/SKILL.md) · [Contribute](CONTRIBUTING.md)

> My dog stops at the same utility pole every morning.
>
> **I see the same pole. My dog might be reading a new edition of the paper.**

Tsukurikata is an [Agent Skill](https://agentskills.io/) for turning one observation into five ideas, a small experiment, and a creative method you can use again.

## One walk, five ideas

1. **A town without roads.** Put a dot wherever your dog stops. Erase the route. What does your dog's town look like?
2. **The morning edition.** Write three imaginary headlines based on how carefully your dog inspects the pole.
3. **Borrowed time.** Find one thing you've never seen on this street. You have until the dog starts walking again.
4. **A score for two feet and four paws.** Keep the footsteps at a steady beat. Let the dog decide how long every rest lasts.
5. **The pole goes for a walk.** In a short story, the pole finally turns the corner to see where its favorite visitor lives.

<details>
<summary><strong>Follow idea 1 from observation to experiment</strong></summary>

| Move | What changes |
| --- | --- |
| Observe | My dog stops at the same pole every morning. |
| Abstract | A place can stay put while the information there changes. |
| Reverse | If my dog were giving me a tour, which places would be on it? |
| Remove | Drop distance, step count, and the line connecting the stops. |
| Make | Draw a translucent dot at each stop. Over time, a single pole may grow darker than the park. |
| Try | Before tomorrow's walk, mark your three landmarks on a sheet of paper. On another, mark the dog's stops. Hold the sheets up to a window. |

**Two maps, one leash.** You might circle the park. Your dog might pick the pole just outside the gate.

The method is **collect only the pauses**. Pick a continuous activity, mark where it stops, then remove the rest. Apply it to reading and you get a book journal made entirely of sentences that kept you from turning the page.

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
$tsukurikata Everyone waves at a departing train long after the person they know has passed.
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

The skill consists of instructions and examples. It has no backend, API key requirement, or executable installer of its own. Your agent handles the conversation and any file access. The skill asks it to write only on explicit request and to keep personal notes out of this repository. With no private destination specified, it returns Markdown in chat.

Pick the map in the walking example and ask for just the method. With no destination, you get a note you can copy.

```md
### Keep only the pauses

From a walk with a dog.

1. Choose a continuous action.
2. Mark the places it stops.
3. Remove the connecting line and compare the remaining marks.

Try it at rehearsal. Mark each place where two musicians wait for each other.
```

[Ten sample responses](evals/responses.md) show how the answer changes when you ask for one question, three ideas or a closer look at the third idea.

## Explore

- [15 ways to change the question](skills/tsukurikata/references/lenses.md)
- [Worked examples in Japanese](skills/tsukurikata/references/examples.md)
- [Notebook rules](skills/tsukurikata/references/notebook.md)
- [Behavior checks](evals/cases.md)

## License

[MIT](LICENSE) © 2026 nomuman
