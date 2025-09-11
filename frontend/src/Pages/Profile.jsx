
import { useEffect} from "react";
import Service from "../utils/http";

const Profile = () => {
    const service = new Service();

    const getData = async () => {
        const response = service.get('user/me');
        console.log(response);
    }
    useEffect(() => {
        getData();
    }, []);

  return (
    <>Profile</>
  )
}

export default Profile
