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

const Empty = () => {
    return (
        <View>
            <Text>Nincs adat</Text>
        </View>
    )
}

const employees2: any[] = []

const Footer = () => {
    return (
        <View>
            <Text>Lábléc</Text>
        </View>
    )
}

const Header = () => {
    return (
        <View>
            <Text>Fejrész</Text>
        </View>
    )
}


const Body = () => {
  return (
    <View style={styles.container}>
          <Text>Dolgozók</Text>
          <FlatList
              ListEmptyComponent={Empty}
              ListFooterComponent={Footer}
              ListHeaderComponent={Header}
              showsVerticalScrollIndicator={false}              
              data={employees}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => (
                  <View style={styles.itemView}>
                      <View style={styles.infoBlock}>
                          <Text style={styles.name}>{ item.name }</Text>
                          <View style={styles.metaRow}>
                              <Text style={styles.position}>
                                  {positions[item.positionId].name ?? `${item.positionId}`}
                              </Text>
                              <Text style={styles.dot}>•</Text>
                              <Text style={styles.city}>{ item.city }</Text>
                          </View>
                      </View>
                      <View style={styles.salaryBox}>
                          <Text style={styles.salaryValue}>{item.salary}</Text>
                          <Text style={styles.salaryCurrency}>LTC</Text>
                      </View>
                  </View>
              )}
          />
    </View>
  )
}

export default Body

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'aliceblue',
        paddingHorizontal: 20,
        flex: 1,
    },
    itemView: {
        flexDirection: 'row',
        backgroundColor: 'white',
        borderWidth: 1,
        borderStyle: 'solid',
        borderColor: 'lightblue',
        borderRadius: 10,
        paddingHorizontal: 18,
        paddingVertical: 20,
        marginTop: 8,
        justifyContent: 'space-between',
    },
    infoBlock: {
        marginRight: 10,
    },
    name: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#282828',
    },
    metaRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    position: {
        color: 'dodgerblue',
    },
    dot: {
        color: 'dodgerblue',
        fontSize: 18,
        
    },
    city: {
        color: 'darkslategray',
    },
    salaryBox: {
        flexDirection: 'row',
        backgroundColor: 'aliceblue',
        borderColor: 'lightblue',
        borderWidth: 1,
        borderRadius: 6,
        paddingHorizontal: 14,
        paddingVertical: 10,
        alignItems: 'baseline',
    },
    salaryValue: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'mediumblue',
        marginRight: 3,
    },
    salaryCurrency: {
        fontSize: 14,
        color: 'dodgerblue',
    },
})