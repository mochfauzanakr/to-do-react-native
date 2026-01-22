import { useState, useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button, Text, TextInput } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function LocalStorage() {
    
    const [name, setName] = useState("");
    const [kelas, setKelas] = useState("");
    const [jurusan, setJurusan] = useState("");

    async function saveData() {
      await AsyncStorage.setItem("name", name)
      await AsyncStorage.setItem("kelas", kelas)
      await AsyncStorage.setItem("jurusan", jurusan);
    }

    async function deleteData() {
      await AsyncStorage.removeItem("name")
      await AsyncStorage.removeItem("kelas")
      await AsyncStorage.removeItem("jurusan");
    }

    async function getData() {
      const storedName = await AsyncStorage.getItem("name");
      const storedKelas = await AsyncStorage.getItem("kelas");
      const storedJurusan = await AsyncStorage.getItem("jurusan");
      if (storedName) {
        setName(storedName);
      }
      if (storedKelas) {
        setKelas(storedKelas);
      }
      if (storedJurusan) {
        setJurusan(storedJurusan);
      }
    }

    useEffect(() => {
      getData();
    }, []);

  return(
    <SafeAreaView>
      <Text>Nama : {name}</Text>
      <TextInput placeholder="Masukkan Nama" onChangeText={setName} />
      <Text>kelas : {kelas}</Text>
      <TextInput placeholder="Masukkan Kelas" onChangeText={setKelas} />
      <Text>jurusan : {jurusan}</Text>
      <TextInput placeholder="Masukkan Jurusan" onChangeText={setJurusan} />      
      <Button title="Simpan Data" onPress={saveData}></Button>
      <Button title="Hapus Data" onPress={deleteData}></Button>
      <Button title="Get Data" onPress={getData}></Button>
    </SafeAreaView>
  );
}