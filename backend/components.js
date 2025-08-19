export default function Navbar() {
  return (
    <nav className="flex justify-between p-4 shadow-lg bg-white">
      <h1 className="text-2xl font-bold">Adarsh Gupta</h1>
      <ul className="flex gap-6">
        <li><a href="#about">About</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
}
