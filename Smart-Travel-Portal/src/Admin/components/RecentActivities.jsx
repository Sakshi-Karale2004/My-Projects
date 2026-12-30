
function RecentActivities() {

  const activities = [
    {
      id: 1,
      title: "New Destination Added",
      description: "A new destination was added to the portal.",
      date: "Today",
      icon: "🌍",
      color: "#dbeafe"
    },
    {
      id: 2,
      title: "Travel Package Updated",
      description: "Travel package details were updated.",
      date: "Today",
      icon: "🧳",
      color: "#dcfce7"
    },
    {
      id: 3,
      title: "Category Deleted",
      description: "A destination category was deleted.",
      date: "Yesterday",
      icon: "📂",
      color: "#fee2e2"
    },
    {
      id: 4,
      title: "User Status Changed",
      description: "A registered user's status was changed.",
      date: "Yesterday",
      icon: "👤",
      color: "#fef3c7"
    },
    {
      id: 5,
      title: "New Promotional Offer Created",
      description: "A new promotional offer was created.",
      date: "2 Days Ago",
      icon: "🎁",
      color: "#f3e8ff"
    }
  ];

  return (
    <div className="recent-activities">

      <div className="activities-header">
        <h3>Recent Activities</h3>
        <span>Latest Updates</span>
      </div>

      <div className="activities-list">

        {activities.map((activity) => (

          <div className="activity-item" key={activity.id}>

            <div
              className="activity-icon"
              style={{ backgroundColor: activity.color }}
            >
              {activity.icon}
            </div>

            <div className="activity-details">
              <h4>{activity.title}</h4>
              <p>{activity.description}</p>
            </div>

            <span className="activity-date">
              {activity.date}
            </span>

          </div>

        ))}

      </div>

    </div>
  );
}

export default RecentActivities;
