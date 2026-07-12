import React from 'react'
import { Link } from "react-router-dom";

function  HeroSection(){
    return (
        <section style={styles.hero}>
            <div style={styles.overlay}> 
                <h1 style={styles.heading}>Welcome to Fake Store</h1>
                <p style={styles.para}>Shop the Products</p>
                <Link to="/products" style={styles.button}>Shop Now</Link>
            </div>
        </section>

         
    )
}

const styles = {
    hero: {
        backgroundImage: "url('https://img.magnific.com/free-photo/shop-clothing-clothes-shop-hanger-modern-shop-boutique_1150-8886.jpg?semt=ais_hybrid&w=740&q=80')",
        width: "100%",
        height: "85vh",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        backgroundSize: "cover",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
    },
    overlay: {
        width: "100%",
        height: "100%",
        display: "flex",
        justifyContent: "center",
        flexDirection: "column",
        alignItems: "center",
    },
    heading: {
        color: "white",
        fontSize: "4rem"
    },
    para: {
        color: "white",
        fontSize: "2.5rem",
        marginTop: "10px"


    },
    button:{
        display:"inline-block",
        background: "#111827",
        marginTop: "20px",
        padding: "10px 25px",
        color: "white",
        textDecoration: "none",
        borderRadius: "10px"

    }


}


export default HeroSection