import { Platform } from 'react-native';
import { scheduleWeekTimeTableNotification } from './notifications';
import AsyncStorage from '@react-native-async-storage/async-storage';

export function parseTimeTable(timeTable) {
  const currentTable = []
  if (timeTable == null) return currentTable;
  Object.keys(timeTable).map((table => {
    const splitted = table.split(' - ').map(time => time.split('.'))
    const start = new Date()
    const end = new Date()
    start.setHours(splitted[0][0]); start.setMinutes(splitted[0][1]); start.setSeconds(0)
    end.setHours(splitted[1][0]); end.setMinutes(splitted[1][1]); end.setSeconds(0)
    currentTable.push({
      data: timeTable[table],
      start: start, end: end
    })
  }))
  return currentTable;
}

export async function loadTimeTableData(Notifications, studentName, classDetails) {
  try {
    const classDataResp = await fetch("https://timetableapp.yuvaraja.workers.dev/timetable", { method: 'POST', body: JSON.stringify({studentName: studentName, classDetails: classDetails, device: Platform.constants}), headers: {'Authorization': 'Bearer TWluZUNvcmVATWluZUNvcmVCb3Q='} })
    const classData = await classDataResp.json()
    AsyncStorage.setItem('timetable', JSON.stringify(classData))
    await Notifications.cancelAllScheduledNotificationsAsync()
    await Notifications.requestPermissionsAsync()
    if (Boolean(await AsyncStorage.getItem('notifications'))) {
      scheduleWeekTimeTableNotification(Notifications, classData)
    }
    return classData;
  } catch { return null }
}