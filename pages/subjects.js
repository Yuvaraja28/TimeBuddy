import * as React from 'react';
import { loadTimeTableData } from "../utils/timetable";
import { SubjectsBlock } from '../components/timetable';
import { RefreshControl, View, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export function Subjects({ navigation, route, Notifications }) {
  const [refreshing, setRefreshing] = React.useState(true);
  const [SubjectsData, setSubjectsData] = React.useState({})

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    const timetableData = await loadTimeTableData(Notifications, route.params.studentName, route.params.classDetails)
    if (timetableData != null) setSubjectsData(timetableData.subjects);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  }, []);
  
  React.useEffect(() => {
    async function fetchDatas() {  
      const timeTableData = await AsyncStorage.getItem('timetable')
      if (timeTableData != null) {
        setSubjectsData(JSON.parse(timeTableData)?.subjects)
        return setTimeout(() => setRefreshing(false), 1000);
      }
      const timetableData = await loadTimeTableData(Notifications, route.params.studentName, route.params.classDetails)
      if (timetableData != null) setSubjectsData(timetableData.subjects);
      setRefreshing(false);
    }
    fetchDatas()
  }, [])

  return (
    <ScrollView style={AppStyles.backgroundBodyColor}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <View style={AppStyles.mainBody}>
        {Object.keys(SubjectsData).map((data, index) => 
          <SubjectsBlock subject_title={data} subjects={SubjectsData} data={data} key={index} />
        )}
      </View>
    </ScrollView>
  );
}