const Footer = () => {
  return (
    <footer className="bg-white dark:bg-dark-lighter py-8 border-t border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="container mx-auto px-4 text-center">
        <p className="text-gray-600 dark:text-gray-400">
          © {new Date().getFullYear()} CineFlix Capstone Project. Built with React & Tailwind.
        </p>
        <p className="text-sm text-gray-500 mt-2">
          Data provided by TMDB API.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
