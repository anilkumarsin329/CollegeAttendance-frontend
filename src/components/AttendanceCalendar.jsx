const AttendanceCalendar = ({ records }) => (
  <div className="rounded-lg border border-gray-200 bg-white p-4">
    <h3 className="mb-3 font-semibold">Recent Attendance Calendar View</h3>
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 md:grid-cols-7">
      {records.slice(0, 21).map((record) => (
        <div
          key={record._id}
          className={`rounded p-2 text-xs text-white ${
            record.status === "present" ? "bg-green-600" : record.status === "late" ? "bg-yellow-600" : "bg-red-600"
          }`}
        >
          <p>{new Date(record.date).toLocaleDateString()}</p>
          <p className="capitalize">{record.status}</p>
        </div>
      ))}
    </div>
  </div>
);

export default AttendanceCalendar;
