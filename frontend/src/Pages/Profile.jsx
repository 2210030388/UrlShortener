
import { useEffect, useState} from "react";
import Service from "../utils/http";
import { Avatar, Image, Title } from "@mantine/core";

const Profile = () => {

    const [data, setData] = useState(null);

    const service = new Service();

    const getData = async () => {
        const response = await service.get('user/me');
        console.log(response);
        setData(response);
    }

    useEffect(() => {
        getData();
    }, []);

  return (
   <div className="center-container">
    <Title>
        <Avatar src={data?.avatar} size='120' radius='120' mx='auto'/>
        {data?.name}<br></br>
        {data?.email}<br></br>
       <h5>Created At :</h5> {data?.createdAt}
    </Title>
</div>
  )
}

export default Profile;
