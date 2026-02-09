import perfume from "../images/image-product-desktop.jpg";
import perfume2 from "../images/image-product-mobile.jpg";
import cartIcon from "../images/icon-cart.svg";

function App() {
  return (
    <>
      {/* max-w-4xl */}
      <div className="bg-[hsl(30_38%_92%)] flex items-center justify-center min-h-screen p-4">
        <div className="bg-white flex flex-col md:flex-row w-full max-w-xl md:max-w-3xl rounded-xl">
          <img
            src={perfume}
            alt="perfume-picture"
            className="hidden md:block md:w-1/2 rounded-l-xl object-cover"
          />
          <img
            src={perfume2}
            alt="perfume-picture"
            className="md:hidden w-full rounded-t-xl object-cover"
          />
          <div className="md:w-1/2 flex flex-col p-8">
            <p className="text-gray-500">P E R F U M E</p>
            <h1 className="text-4xl md:text-5xl mt-5">
              Gabrielle Essence Eau De Parfum
            </h1>
            <p className="mt-6 text-sm md:text-xl text-gray-500">
              A floral, solar and voluptuous interpretation composed by Olivier
              Polge, Perfumer-Creator for the House of CHANEL
            </p>
            <div className="flex gap-5 items-center md:my-auto my-5 ">
              <p className="price text-5xl text-[hsl(158,36%,37%)] font-bold">
                $149.99
              </p>
              <p className="line-through text-gray-500">$169.99</p>
            </div>
            <button className="bg-[hsl(158,36%,37%)] hover:bg-[hsl(158,42%,18%)] rounded-lg flex items-center justify-center gap-3 p-4 m-2 text-lg font-bold">
              <img src={cartIcon} alt="cart-icon" className="w-4 h-4" />
              <p className="text-white">Add to Cart</p>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
