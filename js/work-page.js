function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function nav() {
  const bar = el('div', 'work-nav');
  const home = el('a', '', 'Eric Bi');
  home.href = '/';
  const back = el('a', '', 'Map');
  back.href = '/';
  bar.append(home, back);
  return bar;
}

function link(href, text) {
  const a = el('a', 'work-link', text);
  a.href = href;
  a.target = '_blank';
  a.rel = 'noopener';
  return a;
}

const SECTIONS = [
  {
    title: 'Personality',
    paragraphs: [
      'The first draft was white and indigo. I looked at it and felt nothing. It looked like a tool that wanted me to be efficient. I wanted the plan to feel like reading a book, warm enough that you would stay on the page.',
      'In class we called that a conceptual model. An ebook turns a page, instead of scrolling like a website, because the designer wants you to believe it is a book. I was after the same feeling. The surfaces went to paper, #f3efe6 and #fcfaf5. One green, #2d5a3d, and only the action that commits gets to use it. Titles are Newsreader. Labels and times are Plus Jakarta Sans. Two typefaces. We were told two is enough, and a third has to earn it.',
      'This is the high-fidelity part, when look, feel, and behavior start to matter. Aesthetics are not the design. They still change what a person is willing to trust. Kurosu and Kashimura had people call a prettier ATM easier before they had touched it. Sonderegger and Sauer found the plainer phone was slower, and people made more mistakes on it. Each speaker keeps a color, and the name stays on the lane, so color is never the only way you know who is talking.',
    ],
  },
  {
    title: 'Fewer features',
    paragraphs: [
      'What I disliked first was the number of buttons. Most of them were useless. I would look at a label and not know what it was asking me to do. If I could not tell, I took it off.',
      'Class has a name for the extra stuff. Extraneous load. The task is the talk. A banner, a label that repeats the title, another control for something you can already drag: that sits in your head, and it is not the task. When everything on the page weighs the same, nothing is salient. Your eye has nowhere to land. Finding one control also takes longer the more of them there are.',
      'The page opens on the timeline. Cards is a switch, not a second home. Dragging a block is you moving the thing itself. Move earlier and Move later stay beside it, because a keyboard still needs a way to say the order. I left the sentence under the timeline. A block does not look like you can grab it, so that sentence has to be the signifier. What came off was the sample banner, the studio label, the pill that said ready when Edit limit was the real control, and Choose slides inside a box you could already drop a file into.',
    ],
  },
  {
    title: 'Buttons',
    paragraphs: [
      'A flat button does not look like a button. There is no handle. What you can do with it is the affordance. How you know is the signifier, and on a flat button that signal is a habit. A word, a shape, a fill, and a small change when the pointer lands.',
      'Fitts’ law is about the hand. Bigger, and closer to where you already are, is easier to hit. Save version is the one filled button. Green, at the top of the plan, on the paper. Add block, Save, Update, and Set aside stay quiet. Same height, same corner, a thin line. Press one and it shrinks a little, so the click answers you.',
      'Focus is the same green ring on every control. Hello styles is the list a style guide is supposed to be. The colors, both typefaces, the icons, and what a button does when you hover, press, or tab onto it. A button on Rehearse should feel like the same object as a button on the plan.',
    ],
  },
  {
    title: 'After the meeting',
    paragraphs: [
      'I also took the logistics of scheduling with the TA. Critique does not happen just because a week is busy. Someone has to find the hour and get the demo into the room. I did that.',
      'After the last meeting I updated the demo. Not a new app. The same one. The timeline stays what you see first, and you can drag a block along it. Rehearsal is its own screen, with the slides beside the timer, and the recorder is no longer sitting on the plan. In class, critique is part of the process. The screen you bring back is the point.',
    ],
  },
];

export function renderWork(root) {
  root.replaceChildren();
  root.append(nav());

  const article = el('article', 'work-case');
  const title = el('h2', '', 'Narrative Map');
  title.id = 'work-title';
  article.append(
    el('p', 'work-kicker', 'CIS 4120 · with Advith Akula and Chuyue Wang'),
    title,
    el('p', 'work-question', 'My part was the interface, and the meetings around it. Personality, fewer things on the page, buttons that feel better to press. I scheduled the time with the TA, and after the last meeting I changed the demo.'),
  );

  const hero = el('figure', 'work-hero');
  const img = el('img');
  img.src = '/assets/projects/narrative-map.jpg';
  img.alt = 'Speaking plan in Narrative Map. Three speakers on a timeline, twelve minutes planned against a ten-minute limit.';
  hero.append(img);
  article.append(hero);

  article.append(
    el(
      'p',
      'work-body',
      'Narrative Map is a plan for a timed group talk. The order, the minutes, and the part a later section still needs. Chuyue came up with the idea and built the first prototype. I worked on the screen that was already there.',
    ),
  );

  for (const section of SECTIONS) {
    const block = el('section');
    block.append(el('h3', '', section.title));
    for (const text of section.paragraphs) block.append(el('p', 'work-body', text));
    article.append(block);
  }

  const links = el('p', 'work-links');
  links.append(
    link('https://ericnerwala.github.io/narrative-map/', 'Live workspace'),
    link('https://ericnerwala.github.io/narrative-map/mentor/demo.html?fresh=1', 'Demo'),
    link('https://ericnerwala.github.io/narrative-map/mentor/styles', 'Hello styles'),
    link('https://github.com/ericnerwala/narrative-map', 'GitHub'),
  );
  article.append(links);
  root.append(article);
}
