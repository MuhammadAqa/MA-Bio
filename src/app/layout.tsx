import Header from "./component/Header";
import "./globals.css";


export const metadata = {
  title: "MAqa.ma",
  description: "Welcome to Mohammad Aqa introductory website!",
  google: "<meta name="google-site-verification" content="YOUR_CODE" />"
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html>
      <body>
        <div>
          <Header />
          {children}
        </div>
      </body>
    </html>
  );
}
