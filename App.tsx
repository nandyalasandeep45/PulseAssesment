import React,{useState} from 'react';
 
const staticData1 = [
    {
      isCheckbox: false,
      title: 'Item 1',
      onClickOfList: (val, index) => alert(`List icon ${index + 1} clicked: ${val}`),
    },
     {
      isCheckbox: false,
      title: 'Item 2',
      onClickOfList: (val, index) => alert(`List icon ${index + 1} clicked: ${val}`),
    },
     {
      isCheckbox: false,
      title: 'Item 3',
      onClickOfList: (val, index) => alert(`List icon ${index + 1} clicked: ${val}`),
    },
  ];
const staticData2 = [
    {
      isCheckbox: true,
      title: 'Item 1',
         prefixIcon: 'https://cdn-icons-png.flaticon.com/512/25/25231.png',
      onClickOfList: (val, index) => alert(`List icon ${index + 1} clicked: ${val}`),
    },
     {
      isCheckbox: true,
      title: 'Item 1',
         prefixIcon: 'https://cdn-icons-png.flaticon.com/512/25/25231.png',
      onClickOfList: (val, index) => alert(`List icon ${index + 1} clicked: ${val}`),
    },
     {
      isCheckbox: true,
      title: 'Item 1',
         prefixIcon: 'https://cdn-icons-png.flaticon.com/512/25/25231.png',
      onClickOfList: (val, index) => alert(`List icon ${index + 1} clicked: ${val}`),
    defaultList: [
        {
                  isCheckbox: false,
            title: 'Create New Strategy',
            prefixIcon: 'https://cdn-icons-png.flaticon.com/512/25/25231.png',
            
        },
        {
                  isCheckbox: false,
            title: 'Create New Strategy',
            prefixIcon: 'https://cdn-icons-png.flaticon.com/512/25/25231.png',
            
        },
    ]
    },
    {
      isCheckbox: true,
      title: 'Item 1',
         prefixIcon: 'https://cdn-icons-png.flaticon.com/512/25/25231.png',
      onClickOfList: (val, index) => alert(`List icon ${index + 1} clicked: ${val}`),
    },
     {
      isCheckbox: true,
      title: 'Item 1',
         prefixIcon: 'https://cdn-icons-png.flaticon.com/512/25/25231.png',
      onClickOfList: (val, index) => alert(`List icon ${index + 1} clicked: ${val}`),
    },
     {
      isCheckbox: true,
      title: 'Item 1',
         prefixIcon: 'https://cdn-icons-png.flaticon.com/512/25/25231.png',
      onClickOfList: (val, index) => alert(`List icon ${index + 1} clicked: ${val}`),
    defaultList: [
        {
                  isCheckbox: false,
            title: 'Create New Strategy',
            prefixIcon: 'https://cdn-icons-png.flaticon.com/512/25/25231.png',
            
        },
        {
                  isCheckbox: false,
            title: 'Create New Strategy',
            prefixIcon: 'https://cdn-icons-png.flaticon.com/512/25/25231.png',
            
        },
    ]
    },
  ];
const staticData3 = [
    {
      isCheckbox: false,
      title: 'Item 1',
      onClickOfList: (val, index) => alert(`List icon ${index + 1} clicked: ${val}`),
        suffixIcon: 'https://cdn-icons-png.flaticon.com/512/1828/1828778.png', 
        prefixIcon: 'https://cdn-icons-png.flaticon.com/512/25/25231.png',
         onSuffixClick: () => alert('Suffix clicked for Item 1'),
    },
     {
       isCheckbox: false,
      title: 'Item 1',
      onClickOfList: (val, index) => alert(`List icon ${index + 1} clicked: ${val}`),
        suffixIcon: 'https://cdn-icons-png.flaticon.com/512/1828/1828778.png', 
         prefixIcon: 'https://cdn-icons-png.flaticon.com/512/25/25231.png',
         onSuffixClick: () => alert('Suffix clicked for Item 1'),
    },
     {
      isCheckbox: false,
      title: 'Item 1',
      onClickOfList: (val, index) => alert(`List icon ${index + 1} clicked: ${val}`),
        suffixIcon: 'https://cdn-icons-png.flaticon.com/512/1828/1828778.png', 
         prefixIcon: 'https://cdn-icons-png.flaticon.com/512/25/25231.png',
         onSuffixClick: () => alert('Suffix clicked for Item 1'),
    },
  ];
const staticData4 = [
  {
    isCheckbox: false,
    title: 'Item 1',
    listOfIcons: [
      'https://cdn-icons-png.flaticon.com/512/732/732190.png', // HTML icon
      'https://cdn-icons-png.flaticon.com/512/732/732212.png', // CSS icon
      'https://cdn-icons-png.flaticon.com/512/5968/5968672.png', // JavaScript icon
    ],
    onClickOfList: (val, index) => alert(`List icon ${index + 1} clicked: ${val}`),
    suffixIcon: 'https://cdn-icons-png.flaticon.com/512/1828/1828778.png',
    prefixIcon: 'https://cdn-icons-png.flaticon.com/512/25/25231.png',
    onSuffixClick: () => alert('Suffix clicked for Item 1'),
  },
  {
    isCheckbox: false,
    title: 'Item 2',
    listOfIcons: [
      'https://cdn-icons-png.flaticon.com/512/732/732190.png',
      'https://cdn-icons-png.flaticon.com/512/5968/5968672.png',
    ],
    onClickOfList: (val, index) => alert(`List icon ${index + 1} clicked: ${val}`),
    suffixIcon: 'https://cdn-icons-png.flaticon.com/512/1828/1828778.png',
    prefixIcon: 'https://cdn-icons-png.flaticon.com/512/25/25231.png',
    onSuffixClick: () => alert('Suffix clicked for Item 2'),
  },
  {
    isCheckbox: false,
    title: 'Item 3',
    listOfIcons: [
      'https://cdn-icons-png.flaticon.com/512/732/732212.png',
      'https://cdn-icons-png.flaticon.com/512/5968/5968292.png', // React icon
    ],
    onClickOfList: (val, index) => alert(`List icon ${index + 1} clicked: ${val}`),
    suffixIcon: 'https://cdn-icons-png.flaticon.com/512/1828/1828778.png',
    prefixIcon: 'https://cdn-icons-png.flaticon.com/512/25/25231.png',
    onSuffixClick: () => alert('Suffix clicked for Item 3'),
  },
];

const CustomItem = ({
  isCheckbox,
  prefixIcon,
  suffixIcon,
  title,
  listOfIcons,
  style,
  onSuffixClick,
  onPrefixClick,
  onClickOfList,
    isSelected,
}) => {
  const [hover, setHover] = useState(false);

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        padding: 8,
        ...style,
        justifyContent: 'space-between',
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
           {isCheckbox ? (
          <input
            type="checkbox"
            checked={isSelected}
            readOnly
            style={{ width: 16, height: 16 }}
          />
        ) : (
          isSelected ? (
            <img
              src="https://cdn-icons-png.flaticon.com/512/190/190411.png" // checkmark icon
              alt="selected"
              style={{ width: 16, height: 16 }}
            />
          ) : ! prefixIcon && <div  style={{ width: 16, height: 16 }}/>
        )}

        {prefixIcon && (
          <img
            src={prefixIcon}
            alt="prefix icon"
            onClick={onPrefixClick}
            style={{ width: 20, height: 20, cursor: onPrefixClick ? 'pointer' : 'default' }}
          />
        )}

        {title && <span>{title}</span>}
      </div>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        {hover &&
          listOfIcons?.map((val, ind) => (
            <img
              key={ind}
              src={val}
              alt={`icon-${ind}`}
              onClick={() => onClickOfList?.(val, ind)}
              style={{ width: 20, height: 20, cursor: onClickOfList ? 'pointer' : 'default', marginLeft: 4 }}
            />
          ))}

        {suffixIcon && (
          <img
            src={suffixIcon}
            alt="suffix icon"
            onClick={onSuffixClick}
            style={{ width: 20, height: 20, cursor: onSuffixClick ? 'pointer' : 'default', marginLeft: 4 }}
          />
        )}
      </div>
    </div>
  );
};

const CustomDropdown = ({ title, data, isSelected }) => {
    const [searchValue, setSearchValue] = useState("");
    const filteredData =
  !searchValue.trim()
    ? data
    : data?.filter((item) =>
        item?.title?.toLowerCase()?.includes(searchTerm?.toLowerCase())
      );

    const firstDefaultList = filteredData.find(item => item.defaultList?.length > 0)?.defaultList || [];

  return (
<div style={{ padding: 10, width: 300 }}>
      {title && <p style={{ fontWeight: "bold" }}>{title}</p>}
      <div style={{ 
    borderRadius: 6,
  boxShadow: "0px 2px 6px rgba(0, 0, 0, 0.1)",
 }}>
        <input
          type="text"
          placeholder="Filter"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          style={{
            padding: "12px 10px",
            width: "100%",
            border: "0px solid #ccc",
            boxSizing: "border-box",
          }}
        />
        <div style={{ borderBottom: "1px solid #ddd" }} />
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            marginTop: 0,
            marginBottom: 0,
            maxHeight: 200,
            overflowY: "auto",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {filteredData?.map((item, index) => (
            <li
              key={index}
              style={{
                margin: 4,
                ...(isSelected === index
                  ? { backgroundColor: "#F4F4F4", borderRadius: 4 }
                  : {}),
              }}
            >
              <CustomItem {...item} isSelected={isSelected === index} />
            </li>
          ))}
        </ul>

{firstDefaultList.length > 0 && (
          <div style={{ marginTop: 8 }}>
            <div style={{ borderBottom: "1px solid #ddd", marginBottom: 8 }} />
            {firstDefaultList.map((subItem, subIndex) => (
              <CustomItem key={`sub-${subIndex}`} {...subItem} />
            ))}
          </div>
        )}
      </div>
    </div>);
};
 
export default function App() {
 
  return (
<div style={{ display: 'flex', flexDirection: 'column', gap: 20, overflowY: "auto",
            minHeight: "100vh",height: '100vh',padding: 10}}>
<CustomDropdown title="Date Range" data={staticData1}  isSelected={0}/>
    <CustomDropdown title="Strategy" data={staticData4} />
<CustomDropdown title="Modules" data={staticData2} />
<CustomDropdown title="Filters" data={staticData3} />

</div>
  );
}
