# Lab 1: the site

## Content checklist (chapter 2.4)

1. The home section has exactly two sentences.
2. Each project has What, Why and Result, and a link or a line starting "No link because".
3. The about story is one specific moment, not a list of traits.
4. The ask names one action and one way to reach you.
5. `grep -inE "todo|lorem|project 1|project 2|passionate|welcome to" content/site.md` prints nothing.
6. You can point at the line that proves each of the five above.

## Three questions

First heading: Home

1. Does it carry information the visitor needs? Yes, it says who I am, what I build and what role I want.
2. Can I say who it is for and why I chose it? Yes, it is for someone hiring a junior full-stack developer, because they first ask who I am and what I want.
3. Does it come from my own content? Yes, it is the Home section of content/site.md, and it names SaveBite, which my team built.

## Three questions (home)

Hero

1. Does it carry information the visitor needs? Yes, it says who I am, what I build, what role I want and how to email me.
2. Can I say who it is for and why I chose it? Yes, it is for someone hiring a junior full-stack developer, because they first ask who I am and what I want.
3. Does it come from my own content? Yes, both sentences are the Home section of content/site.md.

First card: SaveBite

1. Does it carry information the visitor needs? Yes, it says what we built, why, and what happened when a friend used it.
2. Can I say who it is for and why I chose it? Yes, it is for the same person hiring, and SaveBite goes first because it is my latest project.
3. Does it come from my own content? The draft on my page did not match content/site.md, so I rewrote it.

What I rewrote: the SaveBite draft had a longer why and a result about bread and eggs that were not in content/site.md. I replaced them with the why and result from content/site.md, through projects.ts. I removed nothing for question 1, because each line tells the visitor something they need.

## Build the home page (chapter 3.4)

Question 3 made me rewrite the SaveBite card. My draft had a longer why and a result about bread and eggs that were not in content/site.md, so I replaced them with the why and result from content/site.md, through projects.ts. I removed nothing for question 1, because each line in the hero and the first card tells the visitor something they need.

## Article outline (chapter 3.10)

- Title: a problem you had
- Problem: what you expected, what happened
- What I tried: two or three attempts, including failures, with the command or output
- What worked and why
- What I would do differently
