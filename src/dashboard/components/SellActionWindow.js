import React, { useState } from "react";
import { Link } from "react-router-dom";

import axios from "axios";
import { useContext } from "react";
import GeneralContext from "./GeneralContext";

import "./BuyActionWindow.css"; // reuse same CSS

const SellActionWindow = ({ uid }) => {
  const { closeSellWindow } = useContext(GeneralContext);

  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(0.0);

  const handleSellClick = async () => {
  const data = {
    name: uid,
    qty: stockQuantity,
    price: stockPrice,
    mode: "SELL",
  };

  console.log("SELLING DATA:", data);

  try {
    const res = await axios.post(
      `${process.env.REACT_APP_API_URL}/newOrder`,
      data,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    console.log("RESPONSE:", res.data);
  } catch (err) {
    console.error("ERROR:", err);
  }

  closeSellWindow();
};

  const handleCancelClick = () => {
    closeSellWindow();
  };

  return (
    <div className="container" id="sell-window" draggable="true">
      <div className="regular-order">
        <div className="inputs">
          <fieldset>
            <legend>Qty.</legend>
            <input
              type="number"
              name="qty"
              id="qty"
              onChange={(e) => setStockQuantity(Number(e.target.value))}
              value={stockQuantity}
            />
          </fieldset>

          <fieldset>
            <legend>Price</legend>
            <input
              type="number"
              name="price"
              id="price"
              step="0.05"
              onChange={(e) => setStockPrice(Number(e.target.value))}
              value={stockPrice}
            />
          </fieldset>
        </div>
      </div>

      <div className="buttons">
        <span>Margin released ₹140.65</span> {/* optional text change */}
        <div>
          <Link className="btn btn-red" onClick={handleSellClick}>
            Sell
          </Link>

          <Link to="" className="btn btn-grey" onClick={handleCancelClick}>
            Cancel
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SellActionWindow;