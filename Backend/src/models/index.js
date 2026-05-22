import User from './User.js'
import Product from './Product.js'
import Favorite from './Favorite.js'

User.belongsToMany(Product, { through: Favorite, foreignKey: 'user_id', as: 'favorites' })
Product.belongsToMany(User, { through: Favorite, foreignKey: 'product_id', as: 'favoritedBy' })

User.hasMany(Favorite, { foreignKey: 'user_id', onDelete: 'CASCADE' })
Favorite.belongsTo(User, { foreignKey: 'user_id' })

Product.hasMany(Favorite, { foreignKey: 'product_id', onDelete: 'CASCADE' })
Favorite.belongsTo(Product, { foreignKey: 'product_id' })

export { User, Product, Favorite }
