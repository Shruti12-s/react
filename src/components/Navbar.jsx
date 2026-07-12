import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return(
    <nav style={style.nav}>
        <h1>Fake Store</h1>
        <div style={style.links}>

            <Link to="/" style={style.link}>Home</Link>
            <Link to="/products" style={style.link}>Products</Link>

        </div>
    </nav>
  )
}

const style = {
    nav: {
        display: "flex",
        justifyContent: "space-between",
        backgroundColor: "yellow",
        alignItems: "center",
        padding: "15px40px",
        color: "black",

    },
    links: { display: "flex", gap: "20px"},
    link: {color: "black", textDecoration: "none", fontWeight: "500"}
}

export default Navbar
