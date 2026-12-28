import "./style.css";
export const metadata = {
  title: "Zulqarnain Imran — UI/UX & Brand Designer",
  description:
    "Portfolio of Zulqarnain Imran, a designer in Rawalpindi, Pakistan specialising in product UX, responsive websites, AI-assisted front-end development, branding and packaging.",
  icons: { icon: "/mark.svg" },
};
export default function Layout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('zi-theme')==='light')document.documentElement.dataset.theme='light'}catch{}",
          }}
        />
        {children}
      </body>
    </html>
  );
}
