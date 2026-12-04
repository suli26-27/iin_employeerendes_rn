import {
    FlatList,
    StyleSheet,
    Text,
    View
} from 'react-native'

const employees = [
    { id: 1, name: 'Nagy János', city: 'Szeged', salary: 395, positionId: 1 },
    { id: 2, name: 'Kovács Anna', city: 'Szolnok', salary: 420, positionId: 2 },
    { id: 3, name: 'Szabó Gábor', city: 'Pécs', salary: 380, positionId: 3 },
    { id: 4, name: 'Tóth Eszter', city: 'Debrecen', salary: 410, positionId: 1 },
    { id: 5, name: 'Horváth Péter', city: 'Győr', salary: 390, positionId: 2 },
    { id: 6, name: 'Varga Diána', city: 'Miskolc', salary: 405, positionId: 3 },
    { id: 7, name: 'Kiss Éva', city: 'Szombathely', salary: 395, positionId: 1 },
    { id: 8, name: 'Molnár Ferenc', city: 'Kecskemét', salary: 415, positionId: 2 },
    { id: 9, name: 'Németh Lili', city: 'Sopron', salary: 385, positionId: 3 },
    { id: 10, name: 'Farkas Henrik', city: 'Zalaegerszeg', salary: 400, positionId: 1 },
    { id: 11, name: 'Balogh Anna', city: 'Zalaegerszeg', salary: 400, positionId: 1 },
    { id: 12, name: 'Papp Mária', city: 'Zalaegerszeg', salary: 400, positionId: 1 },
    { id: 13, name: 'Takács Dávid', city: 'Zalaegerszeg', salary: 400, positionId: 1 },
    { id: 14, name: 'Juhász György', city: 'Zalaegerszeg', salary: 400, positionId: 1 },
    { id: 15, name: 'Lakatos Júlia', city: 'Zalaegerszeg', salary: 400, positionId: 1 },
    { id: 16, name: 'Oláh Iván', city: 'Zalaegerszeg', salary: 400, positionId: 1 },
]

const positions = [
    { id: 1, name: 'fejlesztő' },
    { id: 2, name: 'tervező' },
    { id: 3, name: 'üzemeltető' },
    { id: 4, name: 'tesztelő' },
    { id: 5, name: 'takarító' },
]

const Body = () => {
  return (
    <View>
          <Text>Dolgozók</Text>
          <FlatList
              data={employees}
              renderItem={({ item }) => (
                  <View>
                      
                  </View>
              )}
          />
    </View>
  )
}

export default Body

const styles = StyleSheet.create({})