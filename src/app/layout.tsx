import Header from "./component/Header";
import "./globals.css";


export const metadata = {
  title: "Mohammad Aqa | Personal Profile.ma",
  description: "Welcome to Mohammad Aqa introductory website!",
   verification: {
    google: "IBkcFDJFUG__VNkDdTOcraMg56ZWr50-FDcnxBwaykM",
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
