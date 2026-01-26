import React from 'react';

interface RpIconProps {
    size?: number;
    color?: string;
    style?: React.CSSProperties;
}

const RpIcon: React.FC<RpIconProps> = ({ size = 20, color = 'currentColor', style }) => {
    return (
        <div style={{
            width: size,
            height: size,
            borderRadius: '50%',
            backgroundColor: color,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: size * 0.5,
            fontWeight: 'bold',
            color: 'white',
            flexShrink: 0,
            ...style
        }}>
            Rp
        </div>
    );
};

export default RpIcon;
