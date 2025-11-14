import {Button, Card, CardActions, CardContent, Grid2, TextField, Typography} from "@mui/material";
import CSRFToken from "../auth/CSRFtoken";
import getCookie from "../auth/cookie";


export default function Login(props) {

    const csrftoken = getCookie('csrftoken')

    const handleSubmit = async(e) => {
        e.preventDefault()
        const data = new FormData(e.currentTarget)
        const response = await fetch(`${process.env.REACT_APP_API_URL}/authentication/login`, {
            method: 'POST',
            mode: 'cors',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRFToken': csrftoken,
            },
            body: JSON.stringify({ username: data.get("username"), password: data.get("password") }),
            credentials: 'include'
        });

        if (response.ok) {
            console.log("SUCCESS! YEAH BABY WOOO")
        } else {
            console.log("FAILURE NOOOOO")
        }

    }

    return (
        <Grid2
            container={true}
            spacing={0}
            direction="column"
            alignItems="center"
            justifyContent={"center"}
            style={{ minHeight: "100vh" }}
        >
            <Grid2>
                <Typography variant={"h2"} align={"center"}>
                    Login
                </Typography>
                <Card
                    component="form"
                    onSubmit={handleSubmit}
                    sx={{ margin: "3rem", alignItems: "center" }}
                >
                    <CSRFToken/>
                    <CardContent style={{ display: "flex", justifyContent: "center" }}>
                        <TextField name={"username"} id={"username"} label={"Username"} />
                    </CardContent>
                    <CardContent style={{ display: "flex", justifyContent: "center" }}>
                        <TextField name={"password"} id={"password"} label={"Password"} />
                    </CardContent>
                    <CardActions
                        sx={{
                            alignSelf: "stretch",
                            display: "flex",
                            justifyContent: "flex-end",
                            alignItems: "flex-start",
                            p: 0,
                        }}
                    >
                        <Button href={"/"}>Cancel</Button>
                        <Button type={"submit"}>Login</Button>
                    </CardActions>
                </Card>
            </Grid2>
        </Grid2>
    );
}