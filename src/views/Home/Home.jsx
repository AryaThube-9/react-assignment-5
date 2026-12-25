import CruiseCard from '../../component/CruiseCard/CruiseCard';
import CruiseData from './../../data.json';

function Home() {
    return (
        <>
            {
                CruiseData.map((cruise, index) => (
                    <CruiseCard key={index} cruise={cruise} />
                ))
            }
        </>
    );
}

export default Home;