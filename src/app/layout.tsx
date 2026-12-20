import Header from "./component/Header";
import Writer from "./component/typewriter";
import "./globals.css";


export const metadata = {
  title: "MAqa.ma",
  description: "Welcome to Mohammad Aqa introductory website!",
   verification: {
    google: "IBkcFDJFUG__VNkDdTOcraMg56ZWr50-FDcnxBwaykM",
  },
};


export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html>
      <body>
        <div>
          <Header />
          <Writer/>
          {children}
        </div>
      </body>
    </html>
  );
}
