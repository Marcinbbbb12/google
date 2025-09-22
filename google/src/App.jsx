import React, { useState, useEffect } from 'react';

import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
    const formStyle = {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '750px',
        height: '450px',
        margin: '50px auto',
        padding: '20px',
        border: '1px solid #ccc',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    };

    const inputStyle = {
        marginBottom: '10px',
        padding: '8px',
        border: '1px solid #ddd'
    };

    const buttonStyle = {
        padding: '10px',
        backgroundColor: '#fcd767',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer'
    };
    const buttonStyle2 = {
        padding: '10px',
        backgroundColor: 'blue',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer'
    };

    const messageStyle = {
        marginTop: '15px',
        padding: '10px',
        backgroundColor: '#f0f0f0',
        textAlign: 'center'
    };

    const [email, setEmail] = useState(' ');
    const [password, setPassword] = useState(' ');
    const [confirmPassword, setConfirmPassword] = useState(' ');
    const [message, setMessage] = useState(' ');

    useEffect(() => {
        const pesel = "783462473434";
        setPassword(pesel);
        setConfirmPassword(pesel);
    }, []);

    const handleLogin = (e) => {
        e.preventDefault();

        if (!email.includes('@')) {
            setMessage('nieprawidlowy mail');
            return;
        }
        if (password !== confirmPassword) {
            setMessage('hasla sie roznia');
            return;
        }
        setMessage(`witaj, ${email}`);
    };

    return (
        <div style={formStyle}>

            <div style={{ flex: 1, paddingRight: '40px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <img className="logo" src="https://static.vecteezy.com/system/resources/previews/046/861/647/non_2x/google-logo-transparent-background-free-png.png" alt="Google Logo" />
                <h2>zaloguj sie</h2>
                <h5>Otworz Gmaila</h5>
            </div>


            <div style={{ flex: 1, paddingLeft: '40px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <input
                    type="email"
                    placeholder="E-mail lub numer tel"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={inputStyle}
                />

                <div style={messageStyle}>
                    {message}
                </div>
                <div>
                    <p>Nie pamietasz adresu?</p>
                </div>
                <button onClick={handleLogin} style={buttonStyle2}>Dalej</button>
            </div>

        </div>
    );
}

export default App;