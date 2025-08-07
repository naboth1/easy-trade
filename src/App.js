import React, { useCallback, useEffect, useState } from "react";
import useDerivWebSocket from "./hooks/useDerivWebSocket";

const app_id = '91216';

const loginUrl = `https://oauth.deriv.com/oauth2/authorize?app_id=${app_id}&l=EN`;

function App() {
  const urlParams = new URLSearchParams(window.location.search);
  const token = urlParams.get("token");

  const [balance, setBalance] = useState("Login first");

  const { send, setHandler } = useDerivWebSocket(() => {}, token);

  const handleMessage = useCallback(
    (data) => {
      if (data.msg_type === "authorize") {
        send({ balance: 1 });
      } else if (data.msg_type === "balance") {
        setBalance(data.balance.balance);
      }
    },
    [send]
  );

  useEffect(() => {
    if (token) {
      setHandler(handleMessage);
    }
  }, [token, handleMessage, setHandler]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white">
      <h1 className="text-3xl font-bold mb-4">EasyMarketFX</h1>
      {token ? (
        <p className="text-xl">💰 Balance: {balance}</p>
      ) : (
        <a
          href={loginUrl}
          className="px-6 py-3 bg-green-600 hover:bg-green-700 rounded-md text-white font-semibold text-lg"
        >
          🔐 Login with Deriv
        </a>
      )}
    </div>
  );
}

export default App;
