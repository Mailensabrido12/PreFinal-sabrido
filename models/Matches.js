module.export = (sequalize, DataTypes) => {
  const Matches = sequalize.define("Matches", {
    matches_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    home_team_id: {
      type: DataTypes.INTEGER,
      AllowNull: true.value,
    },
    awat_team_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    schedule_date: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    location,
  });
};
