import { NavLink, Outlet, useLocation } from "react-router";
import "./data.css";

export default function DataLayout() {
  const location = useLocation();

  return (
    <div>
      <div>
        <h1>This is header</h1>
      </div>
      <div>
        <ul>
          <li>
            <NavLink to="/data/product">Products</NavLink>
          </li>
          <li>
            <NavLink to="/data/customer">Customers</NavLink>
          </li>
          <li>
            <NavLink to="/data/seller">Sellers</NavLink>
          </li>
          <li>
            <NavLink
              to={{
                pathname: "/data/product",
                search: "?category=shoes",
                hash: "#top",
              }}
            >
              Product Shoes
            </NavLink>
          </li>
          <li>
            <NavLink to="/data/product/search">Search</NavLink>
          </li>
        </ul>
      </div>
      <div>
        <Outlet />
      </div>
      <div>
        <p>This is footer</p>
        <p>
          Location : {location.pathname}
          {location.search}
          {location.hash}
        </p>
      </div>
    </div>
  );
}
