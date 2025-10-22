import React, { useState } from 'react';
import { AuthContext } from './AuthContex';

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState('');
    const users = {
        name: 'khairul',
        setUser,
        user
    }
    return (
        <AuthContext value={users}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;