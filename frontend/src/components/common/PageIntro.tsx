export function PageIntro({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return <header className="page-intro"><p className="eyebrow">{eyebrow}</p><h1 className="page-title">{title}</h1><p className="page-lead">{text}</p></header>;
}
