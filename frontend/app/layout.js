import Navbar from "../components/Navbar";
import "./globals.css";

export const metadata = {
  title: "Student Management System",
  description: "A full-stack CRUD application",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
