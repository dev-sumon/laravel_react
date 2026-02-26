import Layout from "../layouts/layout";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

const Home = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Login:", { email, password });
    };

    return (
        <div
            style={{
                minHeight: "100vh",
                width: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                overflow: "hidden",
                background: "#ffffff",
                fontFamily: "'Open Sans', sans-serif",
            }}
        >
            {/* Top-right blob */}
            <div
                style={{
                    position: "absolute",
                    top: "-80px",
                    right: "-80px",
                    width: "500px",
                    height: "420px",
                    background: "#6b1517",
                    borderRadius: "0 0 0 60%",
                    zIndex: 0,
                }}
            />

            {/* Bottom-left dark circle */}
            <div
                style={{
                    position: "absolute",
                    bottom: "-120px",
                    left: "-100px",
                    width: "380px",
                    height: "380px",
                    background: "#6b1517",
                    borderRadius: "50%",
                    zIndex: 0,
                }}
            />

            {/* Bottom-left pink circle (overlapping) */}
            <div
                style={{
                    position: "absolute",
                    bottom: "-60px",
                    left: "-40px",
                    width: "300px",
                    height: "300px",
                    background: "#d4a0a0",
                    borderRadius: "50%",
                    zIndex: 1,
                }}
            />

            {/* Bottom-left light circle */}
            <div
                style={{
                    position: "absolute",
                    bottom: "20px",
                    left: "30px",
                    width: "180px",
                    height: "180px",
                    background: "#f0ddd0",
                    borderRadius: "50%",
                    zIndex: 2,
                }}
            />

            {/* Bottom-center pinkish blob */}
            <div
                style={{
                    position: "absolute",
                    bottom: "-60px",
                    left: "30%",
                    width: "260px",
                    height: "200px",
                    background: "#d4a0a0",
                    borderRadius: "50%",
                    zIndex: 0,
                }}
            />

            {/* Content */}
            <div style={{ position: "relative", zIndex: 10, width: "100%", maxWidth: "520px", padding: "0 20px" }}>
                <h1
                    style={{
                        fontFamily: "'Oswald', sans-serif",
                        fontSize: "36px",
                        fontWeight: 700,
                        textAlign: "center",
                        color: "#1a1a1a",
                        marginBottom: "32px",
                    }}
                >
                    Northside Admin Log IN
                </h1>

                <form
                    onSubmit={handleSubmit}
                    style={{
                        background: "#f7f7f7",
                        borderRadius: "16px",
                        padding: "48px 40px 40px",
                        boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
                    }}
                >
                    <p
                        style={{
                            textAlign: "center",
                            fontSize: "15px",
                            color: "#444",
                            marginBottom: "32px",
                        }}
                    >
                        Please fill in your unique admin login details below
                    </p>

                    <label style={{ display: "block", fontSize: "15px", fontWeight: 600, color: "#1a1a1a", marginBottom: "8px" }}>
                        Email address
                    </label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        style={{
                            width: "100%",
                            height: "46px",
                            background: "#d9d9d9",
                            border: "none",
                            borderRadius: "6px",
                            padding: "0 14px",
                            fontSize: "15px",
                            outline: "none",
                            marginBottom: "20px",
                            boxSizing: "border-box",
                        }}
                    />

                    <label style={{ display: "block", fontSize: "15px", fontWeight: 600, color: "#1a1a1a", marginBottom: "8px" }}>
                        Password
                    </label>
                    <div style={{ position: "relative", marginBottom: "8px" }}>
                        <input
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            style={{
                                width: "100%",
                                height: "46px",
                                background: "#d9d9d9",
                                border: "none",
                                borderRadius: "6px",
                                padding: "0 46px 0 14px",
                                fontSize: "15px",
                                outline: "none",
                                boxSizing: "border-box",
                            }}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            style={{
                                position: "absolute",
                                right: "12px",
                                top: "50%",
                                transform: "translateY(-50%)",
                                background: "none",
                                border: "none",
                                cursor: "pointer",
                                padding: 0,
                                color: "#666",
                            }}
                        >
                            {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                        </button>
                    </div>

                    <a
                        href="#"
                        style={{
                            display: "inline-block",
                            fontSize: "14px",
                            color: "#b05a5a",
                            textDecoration: "none",
                            marginBottom: "24px",
                        }}
                    >
                        Forgot password?
                    </a>

                    <button
                        type="submit"
                        style={{
                            width: "100%",
                            height: "50px",
                            background: "#8b1a1a",
                            color: "#ffffff",
                            border: "none",
                            borderRadius: "8px",
                            fontSize: "17px",
                            fontWeight: 600,
                            cursor: "pointer",
                            letterSpacing: "0.5px",
                        }}
                    >
                        Sign In
                    </button>
                </form>
            </div>
        </div>
    );
};


export default Home;