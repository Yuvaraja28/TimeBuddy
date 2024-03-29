export function sendWeekelyNotification(Notifications, timeTableDataObject, subjects, weekDay, hour, minute, amPmFormat) {
  Notifications.scheduleNotificationAsync({
    content: {
      title: '⏰ Upcoming Class',
      body: Array.isArray(timeTableDataObject) ? timeTableDataObject.map((timeTableString) => `${timeTableString} (${subjects[timeTableString].staff})`).join(' or\n') : `${timeTableDataObject} (${subjects[timeTableDataObject].staff})`,
      subtitle: amPmFormat,
      categoryIdentifier: 'collegeClass',
      sticky: true,
    },
    trigger: {
      channelId: 'collegeClass',
      weekday: weekDay,
      hour: hour,
      minute: minute,
      repeats: true
    }
  });
}

export function scheduleWeekTimeTableNotification(Notifications, TimeTableData) {
  ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'].forEach((day, dayNumber) => {
    Object.keys(TimeTableData[day]).forEach((timeDate) => {
      const amPmFormat = timeDate.split(" - ").map(curTime => {
          const splitedT = curTime.split('.')
          return `${String((splitedT[0] % 12) || 12).padStart(2, '0')}:${String(splitedT[1]).padStart(2, '0')} ${(splitedT[0] < 12) ? 'AM' : 'PM'}`
        }).join(' - ')
      const splitTime = timeDate.split(' - ')
      var [startH, startM] = splitTime[0].split('.').map(i => +i)
      if ((startM - 5) < 0) {
        startM -= 5; startM += 60; startH -= 1
      } else {
        startM -= 5
      }
      sendWeekelyNotification(Notifications, TimeTableData[day][timeDate], TimeTableData.subjects, dayNumber+2, startH, startM, amPmFormat)
    })
  })
}