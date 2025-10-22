import { createBrowserRouter } from "react-router";
import App from "../App";
import Home from "../pages/Home";
import ChatSystem from "../pages/ChatSystem";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <App></App>,
        children: [
            {
                index: true,
                element: <Home></Home>
            },
            {
                path:"/chat",
                element: <ChatSystem></ChatSystem>
            }
        ]
    },
]);