import logo from '../../assets/logo.svg';

export const Header = () => {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
        <div className="flex items-center gap-2 sm:gap-3">
          <img 
            src={logo} 
            alt="Document Signature Manager" 
            className="h-8 w-8 sm:h-10 sm:w-10" 
          />
          <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 leading-tight">
            Document Signature Manager
          </h1>
        </div>
      </div>
    </header>
  );
};

