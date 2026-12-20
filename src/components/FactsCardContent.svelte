<script>
    // Two truths and a lie, from Statistician's facts and lies. Picking one
    // reveals which was the lie, and the score is kept in this browser.
    import { onMount, tick } from "svelte";

    const scoreKey = "two-truths-score";

    // Set PUBLIC_FACTS_URL to try a Statistician change before it's deployed
    const factsUrl =
        import.meta.env.PUBLIC_FACTS_URL ??
        "https://statistician.bensoyka.com/public/facts";

    let status = $state("loading");
    let round = $state([]);
    let picked = $state(null);
    let score = $state({ played: 0, spotted: 0 });
    let next = $state();

    let facts = [];
    let groups = [];
    let stories = {};
    let factDeck = [];
    let groupDeck = [];

    const shuffle = (array) => {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    };

    // Facts and lies can hold links, which can't go inside the buttons, so they
    // show as plain text until the reveal
    const plain = (html) => {
        const element = document.createElement("div");
        element.innerHTML = html;
        return element.textContent;
    };

    // A fact can have several lies, so pick one fact's lies at a time, and get
    // through every fact before one comes up again
    const groupLies = (lies) => {
        const byFact = new Map();
        for (const lie of lies) {
            const key = lie.about ?? lie.text;
            byFact.set(key, [...(byFact.get(key) ?? []), lie]);
        }
        return [...byFact.values()];
    };

    const newRound = () => {
        if (groupDeck.length === 0) groupDeck = shuffle([...groups]);
        const group = groupDeck.shift();
        const lie = group[Math.floor(Math.random() * group.length)];

        // Same for the facts, skipping the ones this lie contradicts, since
        // they'd give it away
        const truths = [];
        for (let pass = 0; pass < 2 && truths.length < 2; pass++) {
            if (pass > 0) {
                factDeck.push(
                    ...shuffle(facts.filter((fact) => !factDeck.includes(fact))),
                );
            }
            for (const fact of [...factDeck]) {
                if (truths.length === 2) break;
                if (lie.truths.includes(fact) || truths.includes(fact)) continue;
                truths.push(fact);
                factDeck.splice(factDeck.indexOf(fact), 1);
            }
        }

        round = shuffle([
            ...truths.map((html) => ({
                html,
                text: plain(html),
                story: stories[html],
                lie: false,
            })),
            {
                html: lie.text,
                text: plain(lie.text),
                truth: lie.truths[0],
                lie: true,
            },
        ]);
        picked = null;
    };

    const pick = async (index) => {
        picked = index;
        score = {
            played: score.played + 1,
            spotted: score.spotted + (round[index].lie ? 1 : 0),
        };
        try {
            localStorage.setItem(scoreKey, JSON.stringify(score));
        } catch {}

        // The buttons are gone now, so keep keyboard focus in the card
        await tick();
        next?.focus();
    };

    onMount(async () => {
        try {
            const saved = JSON.parse(localStorage.getItem(scoreKey));
            if (saved?.played >= 0) score = saved;
        } catch {}

        try {
            const response = await fetch(factsUrl);
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            const data = await response.json();
            facts = data.facts ?? [];
            groups = groupLies(data.lies ?? []);
            stories = data.stories ?? {};
            if (facts.length < 4 || groups.length < 1) {
                throw new Error("Not enough facts for a round");
            }
            factDeck = shuffle([...facts]);
            newRound();
            status = "ready";
        } catch (error) {
            console.warn("Failed to load fun facts:", error);
            status = "error";
        }
    });
</script>

{#if status === "loading"}
    <p class="my-2 text-sm text-muted">Loading...</p>
{:else if status === "error"}
    <p class="my-2 text-sm text-muted">
        This card is unavailable right now, try again later.
    </p>
{:else}
    <p class="mt-1">Two of these are true. Which one's the lie?</p>

    <ul class="my-3 grid gap-2" data-nosnippet>
        {#each round as statement, index}
            <li class="m-0!">
                {#if picked === null}
                    <button
                        type="button"
                        class="statement w-full text-left p-3 bg-field rounded-lg"
                        onclick={() => pick(index)}
                    >
                        {statement.text}
                    </button>
                {:else if statement.lie}
                    <div class="p-3 bg-ember color-white rounded-lg">
                        <span class="sr-only">The lie:</span>
                        {@html statement.html}
                        {#if statement.truth}
                            <span class="block mt-1 text-sm opacity-85">
                                Really: {@html statement.truth}
                            </span>
                        {/if}
                    </div>
                {:else}
                    <div class="p-3 bg-field rounded-lg">
                        {@html statement.html}
                        {#if statement.story}
                            <span class="block mt-1 text-sm text-muted">
                                {@html statement.story}
                            </span>
                        {/if}
                    </div>
                {/if}
            </li>
        {/each}
    </ul>

    <!-- Always here, so screen readers announce the result when it appears -->
    <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <p class="text-sm" aria-live="polite">
            {#if picked !== null}
                {round[picked].lie ? "Got it." : "Nope, that one's true."}
                {score.spotted} of {score.played} so far.
            {/if}
        </p>
        {#if picked !== null}
            <button
                type="button"
                class="btn-primary-outline"
                bind:this={next}
                onclick={newRound}>Next round</button
            >
        {/if}
    </div>
{/if}

<style>
    .statement {
        cursor: pointer;
        transition: box-shadow 0.2s ease;
    }

    .statement:hover,
    .statement:focus-visible {
        box-shadow: inset 0 0 0 2px var(--link);
    }

    .bg-ember :global(a) {
        color: inherit !important;
        text-decoration: underline;
    }
</style>
