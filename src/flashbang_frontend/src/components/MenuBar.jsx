import {AppBar, Link, Toolbar, Typography} from "@mui/material";
import Box from "@mui/material/Box";

export default function MenuBar(props) {
    let data = props.links;
    return (
        <AppBar position="static">
            <Toolbar>
                {data.map((item, index) => (
                    <Box margin={"1rem"} key={index}>
                        <Typography>
                            <Link href={item.url} underline={"none"} color={"inherit"}>
                                {item.label}
                            </Link>
                        </Typography>
                    </Box>
                ))}
                <Typography variant="h6" sx={{ flexGrow: 1 }}></Typography>
            </Toolbar>
        </AppBar>
    );
}