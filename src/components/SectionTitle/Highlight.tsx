/** Título con una parte resaltada: { pre, hl, post } de los diccionarios */
export default function Highlight({ text }: { text: { pre: string; hl: string; post: string } }) {
  return (
    <>
      {text.pre}
      <span className="text-brand">{text.hl}</span>
      {text.post}
    </>
  );
}
