const Footer = () => (
  <footer className="border-t border-border py-8">
    <div className="container mx-auto px-6 text-center">
      <p className="text-sm text-muted-foreground">
        © {new Date().getFullYear()} <span className="text-gradient font-mono">&lt;Dev /&gt;</span> — Built with React & Tailwind CSS
      </p>
    </div>
  </footer>
);

export default Footer;
