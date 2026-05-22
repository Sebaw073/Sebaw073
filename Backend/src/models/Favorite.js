import { DataTypes } from 'sequelize'
import sequelize from '../config/database.js'

const Favorite = sequelize.define('Favorite', {
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'user_id',
  },
  productId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'product_id',
  },
}, {
  indexes: [
    {
      unique: true,
      fields: ['user_id', 'product_id'],
    },
  ],
})

export default Favorite
