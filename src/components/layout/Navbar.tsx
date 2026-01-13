import Logo from "../../assets/Logo.svg";
import { Link } from "react-router-dom";
import { RiMenu2Fill } from "react-icons/ri";
import { IoLogIn } from "react-icons/io5";
import { MdDeliveryDining } from "react-icons/md";

const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/#about" },
  { label: "Menu", to: "/menu" },
  { label: "Reservations", to: "/booking" },
];

const Navbar = () => {
  return (
    <>
      <nav>
        <div className="navbar bg-base-100 shadow-sm lg:px-6">
          <div className="navbar-start">
            <div className="dropdown">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost mr-2 lg:hidden"
                aria-label="Open menu"
              >
                <RiMenu2Fill />
              </div>
              <ul
                tabIndex={-1}
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
              >
                {NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <Link to="/" className="cursor-pointer">
              <img src={Logo} alt="Little Lemon Logo" />
            </Link>
          </div>
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="navbar-end flex gap-2">
            <button
              className="btn btn-secondary btn-sm lg:btn-md"
              role="button"
              onClick={() =>
                (
                  document.getElementById("my_modal_2") as HTMLDialogElement
                )?.showModal()
              }
            >
              Login <IoLogIn />
            </button>
            <LoginDialog />
            <Link
              to="/menu"
              role="button"
              className="btn btn-primary btn-sm lg:btn-md"
            >
              Order Online <MdDeliveryDining />
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;

const LoginDialog = () => {
  return (
    <>
      <dialog id="my_modal_2" className="modal">
        <div className="modal-box w-auto max-w-none overflow-visible bg-transparent p-0 shadow-none">
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
            <h1 className="text-center text-2xl">Login</h1>

            <legend className="fieldset-legend sr-only select-none">
              Login
            </legend>
            <label className="label text-neutral">Email</label>
            <input type="email" className="input" placeholder="Email" />
            <label className="label text-neutral">Password</label>
            <input type="password" className="input" placeholder="Password" />
            <button
              className="btn btn-primary mt-4"
              onClick={() => alert("it's working")}
            >
              Login
            </button>
          </fieldset>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button className="cursor-default">close</button>
        </form>
      </dialog>
    </>
  );
};
