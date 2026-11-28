import Header from "./component/Header";
import "./globals.css";


export const metadata = {
  title: "MAqa.ma",
  description: "Welcome to Mohammad Aqa introductory website!",
   verification: {
    google: "PASTE_YOUR_ACTUAL_CODE_HERE",
  },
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
