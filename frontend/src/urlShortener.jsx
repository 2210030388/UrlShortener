import React, {useState} from 'react'
import { Button, Center, TextInput, Text, Stack } from '@mantine/core';

const urlShortener= () => {
    const[originalurl , setoriginalurl] = useState('');
    const[customizelink , setcustomizelink] = useState('');
    const[title , settitle] = useState('');
    const[expiredate , setexpiredate] = useState('');
  return (
    <Center style={{height:"90vh"}}>
        <Stack>
        <Text size = "30px">Shortener Your Url here</Text>

        <TextInput label ="original URL" placeholder= 'Enter your URL' withAsterisk
        onChange= {(e) => setoriginalurl(e.target.value)} value={originalurl}></TextInput>
            
        
         <TextInput label ="customizr your url (Optional)"
        onChange={(e) => setcustomizelink(e.target.value)} value={customizelink}></TextInput>

         <TextInput label ="Title (Optional)"
        onChange= {(e) => settitle(e.target.value)} value={title}></TextInput>

          <TextInput label ="date of expiry (Optional)"
          type='date'
        onChange= {(e) => setexpiredate(e.target.value)} value={expiredate}></TextInput>
   
        <Button variant ='outline' disabled={!originalurl}>Genrate and Shorten URL</Button>
        </Stack>
    </Center>
  )
}

export default urlShortener;
