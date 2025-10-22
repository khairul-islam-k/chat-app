import React, { useContext } from 'react';
import { AuthContext } from '../auth/AuthContex';

const useAuth = () => {
    return useContext(AuthContext);
};

export default useAuth;