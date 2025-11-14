import React, { Component, } from "react";
import Box from "@mui/material/Box";
import { Typography } from "@mui/material";

export default class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(error) {
        // Update state so the next render will show the fallback UI.
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        console.error("Uncaught error:", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <Box
                    alignItems={"center"}
                    justifyContent={"center"}
                    display={"flex"}
                    flexDirection={"column"}
                >
                    <Typography variant={"h2"} margin={"2rem"} color={"error"}>
                        Something Went Wrong
                    </Typography>
                    <Typography>Sorry, something went wrong.</Typography>
                    <Typography margin={"1rem"}>
                        Check the console; the error is described there.
                    </Typography>
                </Box>
            );
        }
        return this.props.children;
    }
}