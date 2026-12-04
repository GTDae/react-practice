import { Fragment } from 'react';

const poem = {
  lines: [
    'I write, erase, rewrite',
    'Erase again, and then',
    'A poppy blooms.'
  ]
};

export default function Poem() {
  return (
    <article>
      {/* Each line returns two elements, so they need a wrapper that can
          take a key. The short <> form cannot, the long Fragment form can.
          Indexes are fine as keys here: a poem's lines never reorder. */}
      {poem.lines.map((line, index) =>
        <Fragment key={index}>
          {index > 0 && <hr />}
          <p>{line}</p>
        </Fragment>
      )}
    </article>
  );
}
