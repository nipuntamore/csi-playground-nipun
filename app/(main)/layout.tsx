
import Navbar from "../(main)/components/navbar";
import AllFooter from "./components/footer";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex-1 w-full bg-background text-foreground">
      <nav>
        <Navbar />
      </nav>

      <div>{children}</div>

      <footer>
        <AllFooter />
      </footer>
    </div>
  );
}
