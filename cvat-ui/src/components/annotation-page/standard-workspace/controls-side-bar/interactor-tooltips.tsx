// Copyright (C) 2021-2022 Intel Corporation
//
// SPDX-License-Identifier: MIT

import React from 'react';
import Image from 'antd/lib/image';
import Paragraph from 'antd/lib/typography/Paragraph';
import Text from 'antd/lib/typography/Text';

interface Props {
    name?: string;
    gif?: string;
    message?: string;
    withNegativePoints?: boolean;
}

function InteractorTooltips(props: Props): JSX.Element {
    const {
        name, gif, message, withNegativePoints,
    } = props;
    const UNKNOWN_MESSAGE = 'Selected interactor does not have a help message';
    const desc = message || UNKNOWN_MESSAGE;
    return (
        <div className='cvat-interactor-tip-container'>
            {name ? (
                <>
                    <Paragraph>{desc}</Paragraph>
                    <Paragraph>
                        <Text>您可以防止服务器请求阻塞</Text>
                        <Text strong>{' Ctrl '}</Text>
                        <Text>键</Text>
                    </Paragraph>
                    <Paragraph>
                        <Text>可通过左键单击图像添加正向评价。 </Text>
                        {withNegativePoints ? (
                            <Text>右键点击图片即可添加负分。 </Text>
                        ) : null}
                    </Paragraph>
                    {gif ? <Image className='cvat-interactor-tip-image' alt='Example gif' src={gif} /> : null}
                </>
            ) : (
                <Text>选择一个交互对象以查看帮助信息</Text>
            )}
        </div>
    );
}

export default React.memo(InteractorTooltips);
