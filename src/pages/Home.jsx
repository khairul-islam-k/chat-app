
import { useNavigate } from 'react-router';
import useAuth from '../hooks/useAuth';

const Home = () => {
    const {setUser} = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        const payload = {name, email , image: "https://i.pravatar.cc/50?img=2"};
        setUser(payload);
        navigate('/chat');
        //{ id: 2, name: "Design Team", image: "https://i.pravatar.cc/50?img=2" }

    } 
    return (
        <div className='flex justify-center'>
            <form onSubmit={handleSubmit}>
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
                    <legend className="fieldset-legend">Name</legend>

                    <label className="label">Name</label>
                    <input type="text" 
                    name='name'
                    required
                    className="input" placeholder="My awesome page" />

                    <label className="label">Email</label>
                    <input type="email"
                    name='email'
                    required
                    className="input" placeholder="my-awesome-page" />


                    <input type="submit" className="btn" placeholder="Name" />
                </fieldset>
            </form>
        </div>
    );
};

export default Home;