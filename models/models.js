const { DataTypes } = require('sequelize');
const db_server = require('../db');

const User = db_server.define('user', {
    id: {type: DataTypes.INTEGER, primaryKey: true, unique: true, autoIncrement: true, allowNull: false},
    email: {type: DataTypes.STRING, unique: true, allowNull: false},
    password: {type: DataTypes.STRING, allowNull: false},
    role: {type: DataTypes.STRING, allowNull: false, defaultValue: 'USER'}
});

const Basket = db_server.define('basket', {
    id: {type: DataTypes.INTEGER, primaryKey: true, unique: true, autoIncrement: true, allowNull: false}
});

const Device = db_server.define('device', {
    id: {type: DataTypes.INTEGER, primaryKey: true, unique: true, autoIncrement: true, allowNull: false},
    name: {type: DataTypes.STRING, unique: true, allowNull: false},
    price: {type: DataTypes.INTEGER, allowNull: false},
    rating: {type: DataTypes.INTEGER, allowNull: false, defaultValue: 0},
    img: {type: DataTypes.STRING, allowNull: false}
});

const Type = db_server.define('type', {
    id: {type: DataTypes.INTEGER, primaryKey: true, unique: true, autoIncrement: true, allowNull: false},
    name: {type: DataTypes.STRING, unique: true, allowNull: false}
});

const Brand = db_server.define('brand', {
    id: {type: DataTypes.INTEGER, primaryKey: true, unique: true, autoIncrement: true, allowNull: false},
    name: {type: DataTypes.STRING, unique: true, allowNull: false}
});

const Device_info = db_server.define('device_info', {
    id: {type: DataTypes.INTEGER, primaryKey: true, unique: true, autoIncrement: true, allowNull: false},
    title: {type: DataTypes.STRING, allowNull: false},
    description: {type: DataTypes.STRING, allowNull: false}
});

const Basket_device = db_server.define('basket_device', {
    id: {type: DataTypes.INTEGER, primaryKey: true, unique: true, autoIncrement: true, allowNull: false}
});

const Rating = db_server.define('rating', {
    id: {type: DataTypes.INTEGER, primaryKey: true, unique: true, autoIncrement: true, allowNull: false},
    rate: {type: DataTypes.INTEGER, allowNull: false}
});

const TypeBrand = db_server.define('type_brand', {
    id: {type: DataTypes.INTEGER, primaryKey: true, unique: true, autoIncrement: true, allowNull: false}
});

User.hasOne(Basket);
Basket.belongsTo(User);

User.hasMany(Rating);
Rating.belongsTo(User);

Basket.hasMany(Basket_device);
Basket_device.belongsTo(Basket);

Type.hasMany(Device);
Device.belongsTo(Type);

Brand.hasMany(Device);
Device.belongsTo(Brand);

Device.hasMany(Rating);
Rating.belongsTo(Device);

Device.hasMany(Basket_device);
Basket_device.belongsTo(Device);

Device.hasMany(Device_info);
Device_info.belongsTo(Device);

Type.belongsToMany(Brand, { through: TypeBrand });
Brand.belongsToMany(Type, { through: TypeBrand });

module.exports = {
    User,
    Basket,
    Device,
    Type,
    Brand,
    Device_info,
    Basket_device,
    Rating,
    TypeBrand
};